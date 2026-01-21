function Profile({ firstName, lastName, middleName, address, birthdate }) {
    return (
        
        <div>
            <h1>Personal Information</h1>
            <p>First Name: {firstName}</p>
            <p>Middle Name: {middleName}</p>
            <p>Last Name: {lastName}</p>
            <p>Address: {address}</p>
            <p>Birthdate: {birthdate}</p>
        </div>
       
    )
}
export default Profile