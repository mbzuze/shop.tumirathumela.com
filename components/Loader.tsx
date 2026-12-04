function Loader() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-stone-100">
      <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-brand border-solid"></div>
      <p className="mt-4 text-stone-600">Loading...</p>
    </div>
  );
}
export default Loader;