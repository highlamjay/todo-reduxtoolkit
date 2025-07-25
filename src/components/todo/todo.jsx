export default function Todo({ name, priority, isCompleted, onToggle }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        marginBottom: '8px',
        textDecoration: isCompleted ? 'line-through' : 'none',
      }}
    >
      <div>
        <span style={{ fontWeight: 'bold' }}>{name}</span>
        <span style={{ marginLeft: '10px', fontStyle: 'italic', color: 'gray' }}>
          ({priority})
        </span>
      </div>

      <input
        type="checkbox"
        checked={isCompleted}
        onChange={onToggle}
        style={{ cursor: 'pointer' }}
      />
    </div>
  )
}
