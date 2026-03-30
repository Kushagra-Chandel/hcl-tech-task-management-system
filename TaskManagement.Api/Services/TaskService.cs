using TaskManagement.Api.DTOs;
using TaskManagement.Api.Mappings;
using TaskManagement.Api.Repositories.Interfaces;
using TaskManagement.Api.Services.Interfaces;

namespace TaskManagement.Api.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;

        public TaskService(ITaskRepository taskRepository)
        {
            _taskRepository = taskRepository;
        }

        public async Task<IEnumerable<TaskItemDto>> GetAllAsync()
        {
            var taskItems = await _taskRepository.GetAllAsync();
            return taskItems.Select(taskItem => taskItem.ToDto());
        }

        public async Task<TaskItemDto?> GetByIdAsync(int id)
        {
            var taskItem = await _taskRepository.GetByIdAsync(id);
            return taskItem?.ToDto();
        }

        public async Task<TaskItemDto> CreateAsync(CreateTaskItemDto createTaskItemDto)
        {
            var taskItem = createTaskItemDto.ToEntity();
            var createdTaskItem = await _taskRepository.AddAsync(taskItem);
            return createdTaskItem.ToDto();
        }

        public async Task<bool> UpdateAsync(int id, UpdateTaskItemDto updateTaskItemDto)
        {
            var existingTaskItem = await _taskRepository.GetByIdAsync(id);

            if (existingTaskItem == null)
            {
                return false;
            }

            updateTaskItemDto.UpdateEntity(existingTaskItem);
            await _taskRepository.UpdateAsync(existingTaskItem);

            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var existingTaskItem = await _taskRepository.GetByIdAsync(id);

            if (existingTaskItem == null)
            {
                return false;
            }

            await _taskRepository.DeleteAsync(existingTaskItem);
            return true;
        }
    }
}