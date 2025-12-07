

document.getElementById("tombol").addEventListener("click", () => {
    setTimeout(()=> {
        document.getElementById("nama").value = "";
        document.getElementById("email").value = "";
        document.getElementById("pesan").value = "";
        reload();
    },1);
})
