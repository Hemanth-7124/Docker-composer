export interface Todo {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
  created_at?: string;
}

export const useTodos = () => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;

  const fetchTodos = async (): Promise<Todo[]> => {
    try {
      const { data } = await useFetch<{ success: boolean; data: Todo[] }>(`${apiBase}/todos`);
      return data.value?.data || [];
    } catch (error) {
      console.error('Error fetching todos:', error);
      return [];
    }
  };

  const createTodo = async (todo: Omit<Todo, 'id' | 'created_at'>): Promise<Todo | null> => {
    try {
      const { data } = await useFetch<{ success: boolean; data: Todo }>(`${apiBase}/todos`, {
        method: 'POST',
        body: todo
      });
      return data.value?.data || null;
    } catch (error) {
      console.error('Error creating todo:', error);
      return null;
    }
  };

  const updateTodo = async (id: number, updates: Partial<Todo>): Promise<Todo | null> => {
    try {
      const { data } = await useFetch<{ success: boolean; data: Todo }>(`${apiBase}/todos/${id}`, {
        method: 'PUT',
        body: updates
      });
      return data.value?.data || null;
    } catch (error) {
      console.error('Error updating todo:', error);
      return null;
    }
  };

  const deleteTodo = async (id: number): Promise<boolean> => {
    try {
      await useFetch(`${apiBase}/todos/${id}`, {
        method: 'DELETE'
      });
      return true;
    } catch (error) {
      console.error('Error deleting todo:', error);
      return false;
    }
  };

  return {
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo
  };
};
