export function Button({ children, onClick }) {
  return (
    <button onClick={onClick} className="text-white bg-blue-500 hover:bg-blue-700 font-bold py-2 px-4 rounded">
      {children}
    </button>
  )
}