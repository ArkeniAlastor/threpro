import './UserT.css';

const users = [
  { id: 1, name: "Оля", age: 20, city: "Киев" },
  { id: 2, name: "Игорь", age: 30, city: "Одесса" },
  { id: 3, name: "Лена", age: 25, city: "Львов" },
];

function UserRow(props) {
  const style = { color: props.young ? "green" : "black" };

  return (
    <li style={style}>
      {props.user.name} — {props.formatAge(props.user.age)} — {props.user.city}
    </li>
  );
}

function UserTable(props) {

  return (
    <ul>
      {props.users.map((u) => (
        <UserRow
          key={u.id}
          user={u}
          formatAge={props.formatAge}
          young={u.age < 25}
        />
      ))}
    </ul>
  );
}

export function UserT() {
  const formatAge = (age) => age + " лет";

  return <UserTable users={users} formatAge={formatAge} />;
}