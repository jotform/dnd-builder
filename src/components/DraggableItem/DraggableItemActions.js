import PropTypes from 'prop-types';
import * as icons from '../../utils/icons';
import { useSelectedElements, useTranslatedTexts } from '../../utils/hooks';
import { usePropStore } from '../../contexts/PropContext';
import { useBuilderStore } from '../../contexts/BuilderContext';
import generateId from '../../utils/generateId';
import getItemActions from '../../utils/getItemActions';

const DEFAULT_TOOLBAR_ALIGN = 'right-align';

const toolbarAlignForItem = (state, selectedId) => {
  const { itemId, position } = state.toolbarPosition ?? {};
  if (itemId == null || itemId === '' || String(itemId) !== String(selectedId)) {
    return DEFAULT_TOOLBAR_ALIGN;
  }
  return position ?? DEFAULT_TOOLBAR_ALIGN;
};

const DraggableItemActions = ({
  actions = getItemActions(),
}) => {
  const {
    DELETE_ITEM,
    DUPLICATE_ITEM,
    ITEM_SETTINGS,
    LOCK_ITEM,
  } = useTranslatedTexts();

  const onAnEventTrigger = usePropStore(state => state.onAnEventTrigger);
  const onItemChange = usePropStore(state => state.onItemChange);
  const onItemRemove = usePropStore(state => state.onItemRemove);
  const onItemAdd = usePropStore(state => state.onItemAdd);

  const setActiveElements = useBuilderStore(state => state.setActiveElements);
  const resetActiveElements = useBuilderStore(state => state.resetActiveElements);
  const setIsRightPanelOpen = useBuilderStore(state => state.setIsRightPanelOpen);

  const selectedElements = useSelectedElements();
  const item = selectedElements[0]; // ACTIONS WORKS ONLY FOR ONE ITEM

  const { isLocked } = item;

  const itemId = item?.id;
  const position = useBuilderStore(s => toolbarAlignForItem(s, itemId));

  const changeLockStatus = () => {
    if (!actions?.lock) return;
    onAnEventTrigger(isLocked ? 'unlockReportItem' : 'lockReportItem', item.itemType);
    onItemChange({ id: item.id }, { isLocked: isLocked ? false : true });
    if (!isLocked) {
      setIsRightPanelOpen(false);
    }
  };

  const deleteItem = () => {
    if (!actions?.delete || isLocked) return;
    setIsRightPanelOpen(false);
    resetActiveElements();
    onItemRemove(item);
    onAnEventTrigger('removeItem', item.itemType);
  };

  const duplicateItem = () => {
    if (!actions?.duplicate || isLocked) return;
    const itemID = generateId();
    onItemAdd({
      ...item,
      id: itemID,
      left: item.left + 50,
      top: item.top + 50,
    });
    onAnEventTrigger('duplicateItem', item.itemType);
    setActiveElements(itemID, true);
    setIsRightPanelOpen(true);
  };

  const openSettings = () => {
    setIsRightPanelOpen(true);
  };

  if (isLocked) {
    return (
      <div className={`report-item-toolbar isLocked forLocked ${position}`}>
        <button
          className="report-item-toolbar-item"
          disabled={!actions?.lock}
          onClick={changeLockStatus}
          type="button"
        >
          <icons.lock className="toolbar-icon" />
        </button>
      </div>
    );
  }
  return (
    <div className={`report-item-toolbar ${position}`}>
      {actions?.settings && (
        <button
          className="report-item-toolbar-item"
          onClick={openSettings}
          title={ITEM_SETTINGS}
          type="button"
        >
          <icons.settings className="toolbar-icon" />
        </button>
      )}
      {actions?.duplicate && (
        <button
          className="report-item-toolbar-item"
          onClick={duplicateItem}
          title={DUPLICATE_ITEM}
          type="button"
        >
          <icons.duplicate className="toolbar-icon" />
        </button>
      )}
      {actions?.lock && (
        <button
          className="report-item-toolbar-item"
          onClick={changeLockStatus}
          title={LOCK_ITEM}
          type="button"
        >
          <icons.unlock className="toolbar-icon" />
        </button>
      )}
      {actions?.delete && (
        <button
          className="report-item-toolbar-item error"
          onClick={deleteItem}
          title={DELETE_ITEM}
          type="button"
        >
          <icons.trash className="toolbar-icon" />
        </button>
      )}
    </div>
  );
};

DraggableItemActions.propTypes = {
  actions: PropTypes.shape({
    delete: PropTypes.bool,
    duplicate: PropTypes.bool,
    lock: PropTypes.bool,
    settings: PropTypes.bool,
  }),
};

export default DraggableItemActions;
