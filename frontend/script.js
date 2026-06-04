async function loadUsers() {
    const response = await fetch('/api/users');
    const users = await response.json();

    let html = '';
    users.forEach(user => {
        html += `<li>${user.name}</li>`;
    });

    document.getElementById('users').innerHTML = html;
}
