import { Socket } from "socket.io";
import type { SeatDTO } from "../shared/dist/SeatDTO";
import type { UserDTO } from "../shared/dist/UserDTO";

export interface CustomSocket extends Socket {
    user?: UserDTO;
    actualSeat?: SeatDTO | null
}

export function EmptyOrRows(rows: any[]): any[] {
    if (!rows) {
        return [];
    }
    return rows;
}
