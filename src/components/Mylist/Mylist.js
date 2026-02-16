import './Mylist.css';

const prodcuts = [
  { title: "cabbage", isFruit: false, id: 1, kg : "1 kg" },
  { title: "garlic", isFruit: true, id: 2, kg : "0.5 kg"  },
  { title: "apple", isFruit: true, id: 3, kg : "2 kg" },
  { title: "kiwi", isFruit: true, id: 4, kg : "1.5 kg" },
  { title: "potato", isFruit: false, id: 5, kg : "3 kg" },
  { title: "banana", isFruit: true, id: 6, kg : "1.2 kg" },
  { title: "ananas", isFruit: true, id: 7, kg : "2.5 kg" },
  { title: "lemon", isFruit: true, id: 8, kg : "0.8 kg" },
];

function Elem(props) {
  const style = { color: props.item.isFruit ? 'magenta' : 'green' };

  return <li style={style}>{props.item.title} - {props.item.id} - {props.item.kg}</li>;
}

export function Mylist() {
  return <ul>
    {prodcuts.map(elem => <Elem item={elem}></Elem>)}
  </ul>;
}
