export default function Home() {
  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-screen-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Home</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow p-4">Card 1</div>
        <div className="card bg-base-100 shadow p-4">Card 2</div>
        <div className="card bg-base-100 shadow p-4">Card 3</div>
      </div>
    </div>
  )
}
