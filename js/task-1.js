// Знайти всі елементи li з класом item усередині ul#categories
const categories = document.querySelectorAll('#categories .item');
const items = document.querySelectorAll('.item li');
// Вивести кількість категорій
console.log('Number of categories:', categories.length);

// Для кожної категорії знайти заголовок <h2> і кількість вкладених <li>
categories.forEach(category => {
    const title = category.querySelector('h2').textContent;
    const elementsCount = category.querySelectorAll('ul li').length;

    console.log(`Category: ${title}`);
    console.log(`Elements: ${elementsCount}`);
});


categories.forEach(category => {
    category.style.display = 'flex';
    category.style.flexDirection = 'column';
    category.style.font = '16px Montserrat, sans-serif';
    category.style.fontWeight = '600';
    category.style.backgroundColor = 'rgba(246, 246, 254, 1)';
    category.style.color = 'rgba(46, 47, 66, 1)';
    category.style.borderRadius = '8px';
    category.style.listStyle = 'none';

});


items.forEach(item => {
    item.style.maxWidth = '360px';
    item.style.height = '40px';
    item.style.margin = '8px 0';
    item.style.display = 'flex';
    // item.style.justifyContent = 'space-between';
    item.style.alignItems = 'center';  
    item.style.fontWeight = '400';
    item.style.fontSize = '16px';
    item.style.lineHeight = '24px';
    item.style.letterSpacing = '4%';

    item.style.padding = '8px 16px';
    item.style.border = '1px solid rgba(128, 128, 128, 1)';
    item.style.borderRadius = '8px';

});

