
import { LinkContainer } from 'react-router-bootstrap'
import { Table, Button } from 'react-bootstrap'
import { FaTrash, FaTimes, FaEdit, FaCheck } from 'react-icons/fa'
import Messaging from '../component/Messaging'
import Loader from '../component/Loader'
import {toast} from 'react-toastify'
import { useGetUsersQuery, useDeleteUserMutation } from '../slices/usersApiSlice'
const UserListScreen = () => {
    
    const { data: users, isLoading, error, refetch } = useGetUsersQuery();

    const [deleteUser] = useDeleteUserMutation();
    const deleteHandler = async (id: any) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
               await deleteUser(id);
                refetch();
                toast.success('User deleted successfully');
            } catch (error: any) {
                toast.error(error?.data?.message || error.message);
            }
        }
    };
    return (
        <>
            <h1>Users</h1>
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Messaging variant="danger">{error}</Messaging>
            ) : (
                <Table striped hover responsive className="table-sm">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Admin</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user: any) => (
                            <tr key={user._id}>
                                <td>{user._id}</td>
                                <td>{user.name}</td>
                                <td><a href={`mailto:${user.email}`}>{user.email}</a></td>

                                <td>
                                    {user.isAdmin ? (
                                        <FaCheck style={{ color: 'green' }} />
                                    ) : (
                                        <FaTimes style={{ color: 'red' }} />
                                    )}
                                </td>

                                <td>
                                    <LinkContainer to={`/admin/user/${user._id}/edit`}>
                                        <Button variant="light" className="btn-sm">
                                            <FaEdit />
                                        </Button>
                                    </LinkContainer>
                                    <Button

                                        variant="danger"
                                        className="btn-sm mx-2"
                                        onClick={() => deleteHandler(user._id)}
                                    >
                                        <FaTrash style={{ color: 'white' }} />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )

            }
        </>
    )
}

export default UserListScreen