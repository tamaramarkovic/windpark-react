'use client';

import { useEffect, useState, useMemo } from 'react';
import './page.css';
import { blockUser, getAllUsers } from '@/actions/user';
import { redirect } from 'next/navigation';
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    flexRender,
    createColumnHelper,
    SortingState
} from '@tanstack/react-table';

type User = {
    id: string;
    userName: string;
    isBlocked: boolean;
};

const columnHelper = createColumnHelper<User>();

export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [userRole, setUserRole] = useState<string | null>(null);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    useEffect(() => {
        const userAddition = localStorage.getItem('userAddition');

        if (userAddition) {
            const userAdditionParse = JSON.parse(userAddition);
            const role = userAdditionParse.role;
            setUserRole(role);
        } else {
            redirect('/user/login');
        }

        (async () => {
            const fetchedUsers = await getAllUsers();
            setUsers(fetchedUsers || []);
            setLoading(false);
        })();
    }, []);

    const handleBlockUser = async (userId: string) => {
        await blockUser(userId);
        setUsers((prevUsers) =>
            prevUsers.map((user) =>
                user.id === userId ? { ...user, isBlocked: true } : user
            )
        );
    };

    const columns = useMemo(
        () => [
            columnHelper.accessor('userName', {
                header: 'Username',
            }),
            columnHelper.display({
                id: 'actions',
                header: 'Block this user',
                enableSorting: false,
                cell: ({ row }) => {
                    const user = row.original;
                    return user.isBlocked ? (
                        <p className="mb-0">Is blocked.</p>
                    ) : (
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleBlockUser(user.id)}
                        >
                            Block
                        </button>
                    );
                },
            }),
        ],
        []
    );

    const table = useReactTable({
        data: users,
        columns,
        state: {
            sorting,
            globalFilter,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: {
                pageSize: 5,
            },
        },
    });

    if (loading) {
        return <p>Loading users...</p>;
    }

    if (userRole !== 'Admin') {
        return <p>You do not have permission to view this page.</p>;
    }

    return (
        <div className="users-wrapper">
            <h2 className="users-title mt-3">
                Here you can see all users and block them.
            </h2>

            <div className="mb-3">
                <input
                    type="text"
                    value={globalFilter ?? ''}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    placeholder="Type username"
                    className="form-control"
                />
            </div>

            <div className="users-table">
                <table className="table">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        onClick={header.column.getToggleSortingHandler()}
                                        style={{
                                            cursor: header.column.getCanSort()
                                                ? 'pointer'
                                                : 'default',
                                            userSelect: 'none',
                                        }}
                                    >
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                        {{
                                            asc: ' 🔼',
                                            desc: ' 🔽',
                                        }[header.column.getIsSorted() as string] ?? null}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <div className="d-flex justify-content-between align-items-center mt-3">
                    <div>
                        <button
                            className="btn btn-outline-secondary btn-sm me-2"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Previous
                        </button>
                        <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Next
                        </button>
                    </div>

                    <span>
                        Page{' '}
                        <strong>
                            {table.getState().pagination.pageIndex + 1} of{' '}
                            {table.getPageCount() || 1}
                        </strong>
                    </span>

                    <select
                        className="form-select form-select-sm w-auto"
                        value={table.getState().pagination.pageSize}
                        onChange={(e) => {
                            table.setPageSize(Number(e.target.value));
                        }}
                    >
                        {[5, 10].map((pageSize) => (
                            <option key={pageSize} value={pageSize}>
                                Show {pageSize}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}