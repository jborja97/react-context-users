import React, { useReducer } from "react";
import UserReducer from "./UserReducer";
import UserContext from "./UserContext";
import axios from "axios";

const UserState = (props) => {
    const initialState = {
        users: [],
        selectedUser: null,
    };

    const [state, dispatch] = useReducer(UserReducer, initialState);

    const getUsers = async () => {
        try {
            const res = await axios.get('https://reqres.in/api/users', {
                headers: {
                    'x-api-key': 'reqres-free-v1',
                    'Content-Type': 'application/json'
                }
            })

            dispatch({
                type: 'GET_USERS',
                payload: res.data.data
            })
        } catch (err) {
            console.error(err)
        }

    };

    const getProfile = async (id) => {
        
        const res = await axios.get('https://reqres.in/api/users/' + id, {

            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        })

        dispatch({
           type: 'GET_PROFILE',
           payload:res.data.data

        })

    };


    return (
        <UserContext.Provider value={{
            users: state.users,
            selectedUser: state.selectedUser,
            getUsers,
            getProfile,
        }}>
            {props.children}

        </UserContext.Provider>

    )

}

export default UserState;
