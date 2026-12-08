import { memo } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { useBuilderStore } from '../../../contexts/BuilderContext';
import { usePropStore } from '../../../contexts/PropContext';
import SettingsItemRenderer from '../../Settings/SettingsItemRenderer';
import { onChangeFunction } from '../../../utils/functions';
import ErrorBoundary from '../../ErrorBoundary/ErrorBoundary';

const Settings = ({
  element = {},
  item = {},
  onChange = () => {},
  settings = {},
  tabs = [],
}) => {
  const itemAccessor = usePropStore(state => state.itemAccessor);
  const activeTab = useBuilderStore(state => state.activeTab);
  const useExperimentalFeatures = usePropStore(state => state.useExperimentalFeatures);

  const onItemChange = (target, changes) => {
    if (item?.isLocked) return false;

    const nextItem = { ...item, ...changes };
    const minimumSize = element.getMinimumSize?.(nextItem);
    if (!minimumSize) return onChange(target, changes);

    const dimensions = {};
    if (nextItem.width < minimumSize.width) dimensions.width = minimumSize.width;
    if (nextItem.height < minimumSize.height) dimensions.height = minimumSize.height;
    return onChange(target, { ...changes, ...dimensions });
  };

  return (tabs.map((tabKey, index) => {
    return (
      <div
        key={index.toString()}
        className={classNames(
          'toolItem-tabContent',
          { hidden: index !== activeTab.right },
          { hasInnerScroll: tabKey === 'MY IMAGES' },
        )}
      >
        {settings[tabKey].map((setting, itemIndex) => {
          if (setting.experimental && !useExperimentalFeatures) {
            return null;
          }
          const customUpdaterFunction = setting.onChange ? setting.onChange : false;
          const defaultItem = element.defaultItem || {};
          const value = (item[setting.key] || item[setting.key] === 0)
            ? item[setting.key] : defaultItem[setting.key] || null;
          const computedValue = setting.value ? setting.value(value, item, itemAccessor) : value;
          const newItem = { ...defaultItem, ...item };
          return (
            <SettingsItemRenderer
              key={`${itemIndex.toString()}_${item.id}_${setting.key}_${setting.uniqueId}`}
              setting={setting}
              settingValue={computedValue}
            >
              {SettingItem => {
                return (
                  <ErrorBoundary
                    item={newItem}
                    level="settings"
                  >
                    <SettingItem
                      config={setting}
                      item={newItem}
                      itemAccessor={itemAccessor}
                      onItemChange={onChangeFunction(
                        setting,
                        onItemChange,
                        newItem,
                        customUpdaterFunction,
                      )}
                      value={computedValue}
                    />
                  </ErrorBoundary>
                );
              }}
            </SettingsItemRenderer>
          );
        })}
      </div>
    );
  }));
};

Settings.propTypes = {
  element: PropTypes.shape({}),
  item: PropTypes.shape({}),
  onChange: PropTypes.func,
  settings: PropTypes.shape({}),
  tabs: PropTypes.arrayOf(PropTypes.string),
};

export default memo(Settings);
