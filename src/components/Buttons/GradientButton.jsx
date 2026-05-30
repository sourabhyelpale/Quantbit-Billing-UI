function GradientButton({
  text,
  onClick
}) {
  return (
    <button
      onClick={onClick}
      className="gradient-btn"
    >
      {text}
    </button>
  );
}

export default GradientButton;