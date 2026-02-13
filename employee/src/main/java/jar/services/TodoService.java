package jar.services;

import org.springframework.stereotype.Service;
import java.util.List;
import jar.model.Todo;
import jar.repo.TodoRepository;

@Service
public class TodoService {

    private final TodoRepository repo;

    public TodoService(TodoRepository repo){
        this.repo = repo;
    }

    public Todo create(Todo todo){
        return repo.save(todo);
    }

    public List<Todo> getAll(){
        return repo.findAll();
    }

    public Todo update(Long id, Todo newTodo){
        Todo t = repo.findById(id).orElseThrow();
        t.setTitle(newTodo.getTitle());
        t.setDescription(newTodo.getDescription());
        t.setCompleted(newTodo.isCompleted());
        return repo.save(t);
    }

    public void delete(Long id){
        repo.deleteById(id);
    }
}
