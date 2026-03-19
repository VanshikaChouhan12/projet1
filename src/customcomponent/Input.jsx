export function Input({ placeholder, onChange, type }) {
  return (
    <input placeholder={placeholder} onChange={onChange} type={type} className="border border-gray-200 rounded-sm h-10 " />
  )
}