import React from 'react';

const defaultItems = [
	{ id: 1, label: 'Главная' },
	{ id: 2, label: 'Каталог' },
	{ id: 3, label: 'Контакты' }
];

export function Pric({ items = defaultItems, activeId = null }) {
	return (
		<ul>
			{items.map(item => (
				<li key={item.id} className={item.id === activeId ? 'active' : ''}>
					{item.label}{item.id === activeId ? ' (активно)' : ''}
				</li>
			))}
		</ul>
	);
}

export default Pric;
