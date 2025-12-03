const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

const form = document.getElementById("createform");
const nameInput = document.getElementById("nameInput");
const surnameInput = document.getElementById("surnameInput");
const fathernameInput = document.getElementById("fathernameInput");
const imageurl = document.getElementById("imageurl");
const ageinput = document.getElementById("ageinput");
const gradeinput = document.getElementById("gradeinput");
const bioinput = document.getElementById("bioinput");
const existImage = document.getElementById("existimage");

fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`)
    .then(res => res.json())
    .then(data => {
        nameInput.value = data.name;
        surnameInput.value = data.surname;
        fathernameInput.value = data.fatherName;
        imageurl.value = data.profilePhoto;
        ageinput.value = data.age;
        gradeinput.value = data.grade;
        bioinput.value = data.bio;

        existImage.src = data.profilePhoto;

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            Swal.fire({
                title: "Do you want to save the changes?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`, {
                        method: "PUT",
                        body: JSON.stringify({
                            name: nameInput.value,
                            surname: surnameInput.value,
                            fatherName: fathernameInput.value,
                            profilePhoto: imageurl.value,
                            age: ageinput.value,
                            grade: gradeinput.value,
                            bio: bioinput.value
                        }),
                        headers: { "Content-type": "application/json" }
                    }).then(() => {
                        Swal.fire("Saved!", "Student updated successfully.", "success")
                            .then(() => {
                                window.location.href = "/index.html";
                            });
                    });
                } else if (result.isDenied) {
                    Swal.fire("Changes are not saved", "", "info").then(()=>{
                        window.location.href="/index.html"
                    })
                }
            });

        });

    });
