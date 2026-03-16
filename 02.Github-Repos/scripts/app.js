function loadRepos() {
	const username = document.getElementById("username").value;
	const url = `https://api.github.com/users/${username}/repos`;
	const list = document.getElementById("repos");
	
	fetch(url)
		.then(res => {
			if(!res.ok){
				throw res.json();
			}
			return res.json()
		})
		.then(data => {
			list.innerHTML = data.map(r => `<li><a href="${r.html_url}">${r.full_name}</a></li>`).join("\n");
		})
		.catch(errPromise => {
			if(errPromise instanceof Promise){
				errPromise.then( err => handleError(err.message));
			} else {
				handleError(errPromise.message);
			}
			
		})

		function handleError(message){
			list.innerText = message;
		}
}	