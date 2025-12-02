// const nama = document.querySelector();
// const email = document.querySelector();
// const messege = document.querySelector();

document.getElementById("tombol").addEventListener("click", () => {
    setTimeout(()=> {
        document.getElementById("nama").value = "";
        document.getElementById("email").value = "";
        document.getElementById("pesan").value = "";
        reload();
    },1);
})
