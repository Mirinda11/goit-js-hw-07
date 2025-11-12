// Знайти всі елементи li з класом item усередині ul#categories
const categories = document.querySelectorAll('#categories .item');
const items = document.querySelectorAll('.item li');
const lists = document.querySelectorAll('.item ul');
const titles = document.querySelectorAll('.item h2');

// const titles = document.querySelectorAll('.item h2');
// Вивести кількість категорій
console.log('Number of categories:', categories.length);

// Для кожної категорії знайти заголовок <h2> і кількість вкладених <li>
categories.forEach(category => {
    const title = category.querySelector('h2').textContent;
    const elementsCount = category.querySelectorAll('ul li').length;

    console.log(`Category: ${title}`);
    console.log(`Elements: ${elementsCount}`);
    // category.style.padding = 0;
});


categories.forEach(category => {


    category.style.listStyle = 'none';
    // category.style.display = 'flex';
    category.style.backgroundColor = 'rgba(246, 246, 254, 1)';
    // category.style.margin = '16px 16px';
    category.style.padding = '16px 16px';
    category.style.color = '#2E2F42';

});


items.forEach(item => {

item.style.listStyle = 'none'; 
    item.style.height = '40px';
    item.style.margin = '8px 0';
    item.style.display = 'flex';
    item.style.padding = '7px 15px';
    item.style.border = '1px solid rgba(128, 128, 128, 1)';
    item.style.borderRadius = '4px';
    item.style.backgroundColor = 'rgba(246, 246, 254, 1)';


});

lists.forEach(list => {
    //     list.style.display = 'flex';
    // list.style.flexDirection = 'column';
    list.style.padding = 0;
    list.style.margin = '16px 0 16px 0';
    // list.style.listStyle = 'none';

});

titles.forEach(title => {
    title.style.fontFamily = 'Montserrat, sans-serif';
    title.style.fontSize = '24px';
    title.style.lineHeight = '32px';
    title.style.margin = '0';
    title.style.color = 'rgba(46, 47, 66, 1)';
    title.style.letterSpacing = '4%';

});

// const bodyChildren = document.body.children;
// console.log(bodyChildren); // HTMLCollection(3) [header, main, footer]