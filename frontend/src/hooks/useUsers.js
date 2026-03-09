import { useEffect, useState } from "react";
import { fetchUsers } from "../api/users.api";

export default function useUsers() {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [filters, setFilters] = useState({
        page: 1,
        limit: 10,
        name: "",
        email: "",
        mobile: "",
        isActive: "",
    });

    const loadUsers = async () => {
        setLoading(true);
        const res = await fetchUsers(filters);
        setRows(res.data.data);
        // console.log("data: "+res.data.data);

        setLoading(false);
    };

    useEffect(() => {
        loadUsers();
    }, [filters]);

    return {
        rows,
        loading,
        filters,
        setFilters,
        selected,
        setSelected,
        reload: loadUsers,
    };
}
