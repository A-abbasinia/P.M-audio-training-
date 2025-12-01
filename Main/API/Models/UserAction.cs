namespace API.Models;

public class UserAction
{
    public int Id { get; set; }             
    public string UserId { get; set; }     
    public string ActionType { get; set; }  
    public string Target { get; set; }      
    public DateTime Timestamp { get; set; } 
}