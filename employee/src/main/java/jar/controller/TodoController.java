package jar.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import jar.model.Todo;
import jar.services.TodoService;

@RestController
@RequestMapping("/todos")
@CrossOrigin
public class TodoController {

    private final TodoService service;

    public TodoController(TodoService service){
        this.service = service;
    }

    @PostMapping
    public Todo create(@RequestBody Todo todo){
        return service.create(todo);
    }

    @GetMapping
    public List<Todo> getAll(){
        return service.getAll();
    }

    @PutMapping("/{id}")
    public Todo update(@PathVariable Long id, @RequestBody Todo todo){
        return service.update(id, todo);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        service.delete(id);
    }
}
