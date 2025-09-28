(function () {
'use strict';

var form = document.getElementById('todo-form');
var input = document.getElementById('todo-input');
var list = document.getElementById('todo-list');
var clearBtn = document.getElementById('clear-done');
var counter = document.getElementById('counter');

function createItem(text) {
    var li = document.createElement('li');
    li.className = 'todo-item';

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'toggle';

    var span = document.createElement('span');
    span.className = 'text';
    span.textContent = text;

    var remove = document.createElement('button');
    remove.className = 'remove';
    remove.setAttribute('aria-label', 'remover');
    remove.textContent = '×';

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(remove);
    return li;
}

function updateCounter() {
    var total = list.querySelectorAll('li').length;
    var done = list.querySelectorAll('li.done').length;
    counter.textContent = (total - done) + ' pendentes / ' + done + ' concluídas';
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.replace(/\s+/g, ' ').trim();
    if (!text) return;
    var li = createItem(text);
    list.appendChild(li);
    input.value = '';
    input.focus();
    updateCounter();
});

list.addEventListener('click', function (e) {
    var target = e.target;

    if (target.classList.contains('remove')) {
    list.removeChild(target.parentNode);
    updateCounter();
    } else if (target.classList.contains('toggle')) {
    var li = target.parentNode;
    if (target.checked) li.classList.add('done');
    else li.classList.remove('done');
    updateCounter();
    }
});

clearBtn.addEventListener('click', function () {
    var dones = list.querySelectorAll('li.done');
    for (var i = dones.length - 1; i >= 0; i--) {
    list.removeChild(dones[i]);
    }
    updateCounter();
    });
})();
