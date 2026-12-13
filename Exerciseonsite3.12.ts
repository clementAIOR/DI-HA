interface ToDo {   id: number; title: string; completed: boolean }
type ToDoDraft = Omit<ToDo,id>
type ToDoPatch = Partial<ToDo>
