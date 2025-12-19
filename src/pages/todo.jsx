import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteTodo,
  getTodos,
  editsTodo,
  addTodo,
  addTodoImg,
  deleteImage,
  checkboxTodo,
} from "../api/todo";
import { useState } from "react";
import { Modal, Input, Checkbox, Button, Card, Row, Col } from "antd";
const Todo = () => {
  const queryClient = useQueryClient();
  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editStatus, setEditStatus] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [newImage, setNewImage] = useState(null);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newStatus, setNewStatus] = useState(false);
  const [addImageId, setAddImageId] = useState(null);
  const [idx, setIdx] = useState(null);
  const [openImage, setOpenImage] = useState(false);
  const { data } = useQuery({
    queryKey: ["posts"],
    queryFn: getTodos,
  });
  const deleteData = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
  const deleteImageData = useMutation({
    mutationFn: deleteImage,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
  const editData = useMutation({
    mutationFn: editsTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
  const addData = useMutation({
    mutationFn: addTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
  const addImageData = useMutation({
    mutationFn: addTodoImg,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
  const checkoutData = useMutation({
    mutationFn: checkboxTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
  const handleAddImage = () => {
    const formData = new FormData();
    for (let i = 0; i < addImageId.length; i++) {
      formData.append("Images", addImageId[i]);
    }
    addImageData.mutate({ id: idx, formData });
    setOpenImage(false);
    setAddImageId(null);
    setIdx(null);
  };
  const handleEdit = () => {
    editData.mutate({
      id: editId,
      name: editName,
      description: editDesc,
      isCompleted: editStatus,
    });
    setOpenEdit(false);
    setEditId(null);
    setEditStatus(false);
  };
  const handleAdd = () => {
    const formData = new FormData();
    formData.append("Name", newName);
    formData.append("Description", newDesc);
    formData.append("Status", newStatus);
    formData.append("Images", newImage);
    addData.mutate(formData);
    setOpenAdd(false);
    setNewStatus(false);
    setNewImage(null);
  };

  return (
    <>
      <main>
        <header>
          <Row justify='space-between' align='middle' gutter={[16, 16]}>
            <Col>
              <Button
                type='primary'
                style={{ marginLeft: 10 }}
                onClick={() => setOpenAdd(true)}
              >
                + Add
              </Button>
            </Col>
          </Row>
        </header>
        <section>
          <Row gutter={[16, 16]}>
            {data?.data?.map((e) => (
              <Col key={e.id} span={8}>
                <Card
                  title={e.name}
                  variant
                  extra={
                    <div>
                      <Button
                        size='small'
                        danger
                        onClick={() => deleteData.mutate(e.id)}
                      >
                        Delete
                      </Button>
                      <Button
                        size='small'
                        onClick={() => {
                          setOpenEdit(true);
                          setEditId(e.id);
                          setEditName(e.name);
                          setEditDesc(e.description);
                          setEditStatus(e.isCompleted);
                        }}
                      >
                        Edit
                      </Button>
                    </div>
                  }
                >
                  <p>{e.description}</p>
                  <Checkbox
                    checked={e.isCompleted}
                    onChange={() => checkoutData.mutate(e.id)}
                  >
                    {e.isCompleted ? "Active" : "inactive"}
                  </Checkbox>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      </main>
      <Modal
        title='Edit Todo'
        open={openEdit}
        onOk={handleEdit}
        onCancel={() => setOpenEdit(false)}
      >
        <Input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          placeholder='Name'
        />
        <Input
          value={editDesc}
          onChange={(e) => setEditDesc(e.target.value)}
          placeholder='Description'
          style={{ marginTop: 10 }}
        />
        <Checkbox
          checked={editStatus}
          onChange={(e) => setEditStatus(e.target.checked)}
          style={{ marginTop: 10 }}
        >
          Completed
        </Checkbox>
      </Modal>
      <Modal
        title='Add Todo'
        open={openAdd}
        onOk={handleAdd}
        onCancel={() => setOpenAdd(false)}
      >
        <Input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder='Name'
        />
        <Input
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
          placeholder='Description'
          style={{ marginTop: 10 }}
        />
        <Checkbox
          checked={newStatus}
          onChange={(e) => setNewStatus(e.target.checked)}
          style={{ marginTop: 10 }}
        >
          Completed
        </Checkbox>
        <input
          type='file'
          onChange={(e) => setNewImage(e.target.files[0])}
          style={{ marginTop: 10 }}
        />
      </Modal>
      <Modal
        title='Add Image'
        open={openImage}
        onOk={handleAddImage}
        onCancel={() => setOpenImage(false)}
      >
        <input
          type='file'
          multiple
          onChange={(e) => setAddImageId(e.target.files)}
        />
      </Modal>
    </>
  );
};
export default Todo;
