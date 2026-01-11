function enviar() {
    
    let name = document.getElementById("name").value;
    let uDocument = document.getElementById("document").value;
    let res = document.getElementById("res");
    let ok = false;

    fetch("http://localhost:8080/users", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: name, document:uDocument})
    }).then(data => {
        console.log(data);
        if (data.ok == true) {
            ok = true;
        } else {
            ok = false;
        }

        if (ok == true) {
            res.innerText = "Usuário cadastrado com sucesso!";
            setTimeout(() => {
                res.innerText = "";
            }, 2000)
        }
    }).catch(err => {console.log(err)});

}
