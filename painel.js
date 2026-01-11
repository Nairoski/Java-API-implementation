window.addEventListener("DOMContentLoaded", () => {
    let list = document.getElementById("list");

    fetch("http://localhost:8080/users", {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    }).then(res => res.json()).then(data => {
        console.log(data);

        if (Array.isArray(data)) {
            data.forEach((user, index) => {
                const item = document.createElement('div');
                item.className = 'user-item';

                item.innerHTML = `
                    <p><strong>ID:</strong> ${user.id}</p>
                    <p><strong>Nome: </strong> ${user.name || 'Não informado'}</p> 
                    <p><strong>Document: </strong> ${user.document || 'Não informado'} </p>
                    <hr>
                `;

                list.appendChild(item);

            });
        } else {
            const item = document.createElement('div');
            item.innerHTML = JSON.stringify(data, null, 2);
            list.appendChild(item);
        }

    }).catch(err => {console.log(err)});

})