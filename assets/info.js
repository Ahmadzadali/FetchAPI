const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`)
    .then(res => res.json())
    .then(stu => {
        const container = document.getElementById("studentInfo");

        container.innerHTML = `
            <h3>${stu.name} ${stu.surname}</h3>
            <img src="${stu.profilePhoto}" width="120" class="img-thumbnail mb-3">

            <p><strong>Father Name:</strong> ${stu.fatherName}</p>
            <p><strong>Age:</strong> ${stu.age}</p>
            <p><strong>Grade:</strong> ${stu.grade}</p>
            <p><strong>Bio:</strong> ${stu.bio}</p>

            <a href="update.html?id=${stu.id}" class="btn btn-warning">Update</a>
            <button class="btn btn-danger ms-2" id="deleteBtn">Delete</button>
        `;

        document.getElementById("deleteBtn").addEventListener("click", () => {
            Swal.fire({
                title: 'Are you sure?',
                text: "You won't be able to revert this!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`, {
                        method: "DELETE"
                    }).then(res => {
                        if (res.ok) {
                            Swal.fire(
                                'Deleted!',
                                'Student has been deleted.',
                                'success'
                            ).then(() => {
                                window.location.href = "index.html";
                            });
                        }
                    });
                }
            });
        });
    });
