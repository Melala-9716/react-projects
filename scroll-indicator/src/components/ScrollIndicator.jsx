
function ScrollIndicator({ scrollProgress, availableHeight }) {
  return (
    <>
      <p className="text-center">
        {Math.round(scrollProgress)}%
      </p>

      <h1 className="text-3xl font-bold text-center py-8">
        Scroll Indicator
      </h1>

      <div className="fixed right-0 top-0 h-full w-5 bg-pink-300 z-50">
        <div
          className="absolute left-0 w-5 h-[200px] bg-pink-600 rounded-full transition-all duration-100"
          style={{
            top: `${(scrollProgress / 100) * availableHeight}px`,
          }}
        ></div>
      </div>
    </>
  );
}

export default ScrollIndicator;
