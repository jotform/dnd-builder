const defaultActions = {
  delete: true,
  duplicate: true,
  lock: true,
  settings: true,
};

const getItemActions = accessorData => accessorData?.actions || defaultActions;

export default getItemActions;
