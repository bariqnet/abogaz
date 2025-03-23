'use client';
import { FaEnvelopeOpen, FaEnvelopeOpenText, FaInfoCircle, FaTrashAlt } from "react-icons/fa";
import UseAuthStore from "../store";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";


export default function Home() {

  const userStore = UseAuthStore();

  const [voyagesList, setVoyagesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newOrders, setNewOrders] = useState<any[]>([]);
  const [commentsList, setCommentsList] = useState<any[]>([]);
  const [messagesList, setMessagesList] = useState<any[]>([]);
  

    

  return (
	<main className="drawer-content">
		<div className="min-h-screen bg-gray-50 p-6">
			<div className="w-full flex flex-col">
				{/* Title */}
				<h1 className="text-xl font-bold mb-6 text-gray-700">
					Orders
				</h1>
				{/* High-level row: Orders overview */}
				<div className="grid grid-cols-4 gap-2 mb-8">
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Pending</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">pending</div>
						</div>
					</div>
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Preparing</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">preparing</div>
						</div>
					</div>
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Shipping</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">shipping</div>
						</div>
					</div>
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Delivered</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">delivered</div>
						</div>
					</div>
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Waiting for Payment</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">waiting for payment</div>
						</div>
					</div>
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Canceled</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">canceled</div>
						</div>
					</div>
					<div className="stats shadow">
						<div className="stat">
							<div className="stat-figure text-primary">
								<FaInfoCircle />
							</div>
							<div className="stat-title">Total Products</div>
							<div className="stat-value">0</div>
							<div className="stat-desc">products</div>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 gap-6 mb-8">
					<div>
						<h2 className="text-xl font-bold mb-4 text-gray-700">New Orders</h2>
						<div className="w-full card bg-white shadow-md rounded-lg">
							<table className="table">
								<thead>
									<tr>
										<th>Order Number</th>
										<th>User</th>
										<th>Status</th>
									</tr>
								</thead>
								<tbody>
									{newOrders.map((order) => (
										<tr key={order.id}>
											<td>{order.id}</td>
											<td>{order.userName}</td>
											<td>{order.status}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	</main>
  );
}
