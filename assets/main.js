fetch("http://gadimovsabir-001-site9.mtempurl.com/api/Students")
    .then(response => response.json())
    .then(data => {
        const cardiv = document.querySelector(".studentbody");

        data.forEach((stu) => {
            cardiv.innerHTML += `
          <tr>
              <th scope="row">${stu.id}</th>
              <td>${stu.name}</td>
              <td>${stu.surname}</td>
              <td>${stu.fatherName}</td>
              <td><img width="40" height="40" src="${stu.profilePhoto}" alt="Photo"></td>
              <td>${stu.age}</td>
              <td>${stu.grade}</td>
              <td>${stu.bio}</td>
              <td>
              <a href="info.html?id=${stu.id}" data-id="${stu.id}"class="btn btn-success infob">Info</a>
              <a href="update.html?id=${stu.id}" data-id="${stu.id}"class="btn btn-primary updateb">Update</a>
              <button data-id="${stu.id}"class="btn btn-danger deleteb">Delete</button>
              </td>
          </tr>`;
        });

        const deletebutton = document.querySelectorAll(".deleteb");

        deletebutton.forEach(btn => {
            btn.addEventListener("click", (e) => {
                let id = btn.getAttribute("data-id");

                Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                    if (result.isConfirmed) {

                        fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`, {
                            method: "DELETE"
                        }).then(res => {
                            if (res.ok) {
                                Swal.fire({
                                    title: "Deleted!",
                                    text: "Student has been deleted.",
                                    icon: "success"
                                }).then(() => {
                                    window.location.reload();
                                });
                            }
                        });

                    }
                });
            });
        });

    })
        

    
