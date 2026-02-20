import './Gallery.css';

const images = [
  { id: 1, url: "...", title: "Фото 1", author: "Ирина" },
  { id: 2, url: "...", title: "Фото 2", author: "Артём" },
  { id: 3, url: "...", title: "Фото 3", author: "Кирилл" },
];

function GalleryItem(props) {
  return (
    <li className="gallery-item">
      <img className="gallery-img" src={props.item.url} alt={props.item.title} />
      <p className="gallery-title">{props.item.title}</p>
      <p className="gallery-author">{props.item.author}</p>
    </li>
  );
}

export function Gallery(props) {
  if (!props.items || props.items.length === 0) {
    return <p>Нет изображений для отображения</p>;
  }

  return (
    <ul className="gallery">
      {props.items.map((elem) => (
        <GalleryItem key={elem.id} item={elem} />
      ))}
    </ul>
  );
}

export default function GalleryBlock() {
  return <Gallery items={images} />;
}