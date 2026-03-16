function loadCommits() {

    const username = document.getElementById("username");
    const repo = document.getElementById("repo");
    const ulEl = document.getElementById("commits");


    const url = `https://api.github.com/repos/${username.value}/${repo.value}/commits`;

    fetch(url)
    .then(res => {
        
        if(!res.ok){
            throw { status: res.status };
        }
        
        return res.json()})
        
    .then(data => {
        ulEl.innerHTML = data.map(element => `<li>${element.commit.author.name}: ${element.commit.message}</li>`).join("\n");
    })
    .catch(err => {
        ulEl.innerHTML = `<li>Error: ${err.status} (Not Found)</li>`
    })
}