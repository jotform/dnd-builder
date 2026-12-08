import * as icons from '../../../utils/icons';
import { useScrollToPage, useTranslatedTexts } from '../../../utils/hooks';
import { usePropStore } from '../../../contexts/PropContext';
import { useBuilderStore } from '../../../contexts/BuilderContext';

const AddSlideButton = () => {
  const { ADD_SLIDE } = useTranslatedTexts();
  const onPageAdd = usePropStore(state => state.onPageAdd);
  const disableInteraction = usePropStore(state => state.disableInteraction);
  const isAddDisabled = disableInteraction.indexOf('add') > -1;
  const visiblePageOrder = useBuilderStore(state => state.visiblePageOrder);
  const setVisiblePageOrder = useBuilderStore(state => state.setVisiblePageOrder);
  const scrollToPage = useScrollToPage();

  const onAddItemClick = () => {
    if (isAddDisabled) return;
    const newPageIndex = visiblePageOrder + 1;
    onPageAdd(newPageIndex);
    scrollToPage(newPageIndex, 350);
    window.setTimeout(() => {
      setVisiblePageOrder(newPageIndex);
    }, 100);
  };

  return (
    <button
      className="slides-navigator-add-item"
      disabled={isAddDisabled}
      onClick={onAddItemClick}
      title={ADD_SLIDE}
      type="button"
    >
      <icons.plus className="slides-navigator-add-item-icon" />
      <span className="slides-navigator-add-item-text">{ADD_SLIDE}</span>
    </button>
  );
};

export default AddSlideButton;
