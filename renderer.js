const information = document.getElementById('info')
information.innerText = `This app is using Chrome (v${versions.chrome()}), Node.js (v${versions.node()}), and Electron (v${versions.electron()})`

document.querySelector('#test').addEventListener('click', async () => {
    const msg = await window.versions.ping()
    console.log({ msg });

    window.alert(msg)
})