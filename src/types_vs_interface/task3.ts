type Status =
    | "active"
    | "inactive"
    | "pending";



let status: Status;

status = "active";

status = "pending";

status = "inactive";

// Error
status = "deleted";