const Header = () => {
    const user=localStorage.getItem("user");
  return (
    <div>
        <h2>Employee managamnet</h2>
        <div>
            <span>{user} </span>
            
            <button
            onClick={()=>{
                localStorage.clear();
                window.location.href="/"
            }}>
                Logout
            </button>
        </div>
    </div>
  )
}

export default Header