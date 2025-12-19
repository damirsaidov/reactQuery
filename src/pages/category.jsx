import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost, fetchPosts, postTodo, editTodo } from "../api/todo";
import Error from "../components/Error";
import Loader from "../components/Loader";
import { Button, Input, Space, Modal } from "antd";
import { useState } from "react";
function Category() {
  const queryClient = useQueryClient();
  const [editName, setEditName] = useState("");
  const [idx, setEditingId] = useState(null);
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
  const addMutation = useMutation({
    mutationFn: postTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
  const editMutation = useMutation({
    mutationFn: editTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setModal(false);
      setEditingId(null);
    },
  });
  const handleEdit = (id, currentName) => {
    setEditingId(id);
    setEditName(currentName);
    setModal(true);
  };
  const handleSaveEdit = () => {
    editMutation.mutate({ id: idx, name: editName });
  };
  const handleCancel = () => {
    setModal(false);
    setEditingId(null);
  };
  if (isLoading)
    return (
      <div>
        <Loader />
      </div>
    );
  if (error)
    return (
      <div>
        <Error />
      </div>
    );

  return (
    <div>
      <Space>
        <Input
          placeholder='Name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type='primary' onClick={() => addMutation.mutate(name)}>
          Add
        </Button>
      </Space>
      <div>
        {data?.data?.map((e) => (
          <div key={e.id}>
            <h1>{e.name}</h1>
            <Space>
              <Button onClick={() => handleEdit(e.id, e.name)}>Edit</Button>
              <Button danger onClick={() => deleteMutation.mutate(e.id)}>
                Delete
              </Button>
            </Space>
          </div>
        ))}
      </div>
      <Modal
        title='Edit Category'
        open={modal}
        onOk={handleSaveEdit}
        onCancel={handleCancel}
      >
        <Input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          placeholder='Enter new name'
        />
      </Modal>
    </div>
  );
}
export default Category;
