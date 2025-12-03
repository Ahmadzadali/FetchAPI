const createform  = document.getElementById("createform")
const nameInput = document.getElementById("nameInput")
const surnameInput = document.getElementById("surnameInput")
const fathernameInput = document.getElementById("fathernameInput")
const imageurl = document.getElementById("imageurl")
const ageinput = document.getElementById("ageinput")
const gradeinput = document.getElementById("gradeinput")
const bioinput = document.getElementById("bioinput")



createform.addEventListener("submit",(e)=>{
    e.preventDefault()
    let name = nameInput.value
    let surname  = surnameInput.value
    let fatherName=fathernameInput.value
    let profilePhoto=imageurl.value
    let age=ageinput.value
    let grade = gradeinput.value
    let bio = bioinput.value

    fetch("http://gadimovsabir-001-site9.mtempurl.com/api/Students",{
        method:"POST",
        body:JSON.stringify({
            name,
            surname,
            fatherName,
            profilePhoto,
            age,
            grade,
            bio
        }),
        headers:{'Content-type':'application/json'}
        
        }).then(res=>{
            console.log(res)

            if(res.ok){
                window.location.href="/index.html"
            }else{
                document.getElementById("errormessage").innerHTML="Xeta bas verdi .Zehmet olmasa bir daha yoxlayin"
            }

        }).catch(error=>{
            console.log(error)
        })
    })

    
