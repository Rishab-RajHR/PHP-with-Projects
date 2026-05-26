<!-- 
 
mysqli_connect() : It is used to establish a connection with the MySQL server.
 
$conn = mysqli_connect($db_hostname, $db_username, $db_password, $db_name);


mysqli_query() : It is used to execute an SQL query on the selected database.

$result = mysqli_query($conn,$sql);



mysqli_fetch_assoc() : It is used to fetch the data from the reference object that we get from the mysqli_query() function in case of SELECT queries.

$row = mysqli_fetch_assoc($result);



mysqli_error() : It returns the last error message for the last call to mysqli_query().

echo mysqli_error($conn);



mysqli_close() : It closes the previously opened connection with the MySQL server.

mysqli_close($conn);

-->