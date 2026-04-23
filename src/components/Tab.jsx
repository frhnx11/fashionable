const Tab = ({ tab, handleClick }) => {
  return (
    <div className="tab-btn rounded-4" onClick={handleClick}>
      <img
        src={tab.icon}
        alt={tab.name}
        className="w-11/12 h-11/12 object-contain"
      />
    </div>
  );
};

export default Tab;
