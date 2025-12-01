using API.Models;

namespace API.Services;

public interface IUserActionService
{
    void LogClick(UserClickModel model);
    void LogPageEnter();
    void LogPageExit();
}