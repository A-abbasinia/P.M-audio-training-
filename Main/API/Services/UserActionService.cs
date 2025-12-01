using API.Data;
using API.Models;

namespace API.Services;

public class UserActionService : IUserActionService
{
    private readonly AppDbContext _db;

    public UserActionService(AppDbContext db)
    {
        _db = db;
    }

    public void LogClick(UserClickModel model)
    {
        var action = new UserAction
        {
            UserId = "Anonymous", // You can replace with real user/session id
            ActionType = "Click",
            Target = model.ButtonId,
            Timestamp = model.Timestamp
        };

        _db.UserActions.Add(action);
        _db.SaveChanges();
    }

    public void LogPageEnter()
    {
        var action = new UserAction
        {
            UserId = "Anonymous",
            ActionType = "PageEnter",
            Target = "Page",
            Timestamp = DateTime.UtcNow
        };

        _db.UserActions.Add(action);
        _db.SaveChanges();
    }

    public void LogPageExit()
    {
        var action = new UserAction
        {
            UserId = "Anonymous",
            ActionType = "PageExit",
            Target = "Page",
            Timestamp = DateTime.UtcNow
        };

        _db.UserActions.Add(action);
        _db.SaveChanges();
    }
}
