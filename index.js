// العناصر الأساسية من DOM
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');
const listElement = document.querySelector('.to-do__list');
const templateElement = document.querySelector('#to-do__item-template');

// تحميل المهام من localStorage عند تحميل الصفحة
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        try {
            return JSON.parse(savedTasks);
        } catch (e) {
            return [];
        }
    }
    return [];
}

// حفظ المهام في localStorage
function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// جلب المهام الحالية من DOM
function getTasksFromDOM() {
    const taskElements = listElement.querySelectorAll('.to-do__item-text');
    const tasks = [];
    taskElements.forEach(element => {
        tasks.push(element.textContent);
    });
    return tasks;
}

// إنشاء عنصر مهمة جديد
function createItem(taskText) {
    const clone = templateElement.content.cloneNode(true);
    const textElement = clone.querySelector('.to-do__item-text');
    
    // تعيين نص المهمة
    textElement.textContent = taskText;
    
    // زر التعديل
    const editButton = clone.querySelector('.to-do__item-button_type_edit');
    editButton.addEventListener('click', () => {
        textElement.contentEditable = 'true';
        textElement.focus();
    });
    
    // معالج فقدان التركيز (blur) للتعديل
    textElement.addEventListener('blur', () => {
        textElement.contentEditable = 'false';
        const tasks = getTasksFromDOM();
        saveTasks(tasks);
    });
    
    // زر الحذف
    const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
    deleteButton.addEventListener('click', () => {
        const liElement = deleteButton.closest('.to-do__item');
        liElement.remove();
        const tasks = getTasksFromDOM();
        saveTasks(tasks);
    });
    
    // زر النسخ
    const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
    duplicateButton.addEventListener('click', () => {
        const newItem = createItem(taskText);
        listElement.prepend(newItem);
        const tasks = getTasksFromDOM();
        saveTasks(tasks);
    });
    
    return clone;
}

// عرض المهام المحفوظة عند تحميل الصفحة
function displayTasks() {
    const tasks = loadTasks();
    tasks.forEach(task => {
        const item = createItem(task);
        listElement.append(item);
    });
}

// معالج إرسال النموذج
formElement.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskText = inputElement.value.trim();
    if (taskText === '') return;
    
    // إنشاء عنصر جديد وإضافته في البداية
    const newItem = createItem(taskText);
    listElement.prepend(newItem);
    
    // حفظ المهام
    const tasks = getTasksFromDOM();
    saveTasks(tasks);
    
    // مسح حقل الإدخال
    inputElement.value = '';
    inputElement.focus();
});

// تحميل المهام عند تحميل الصفحة
displayTasks();
