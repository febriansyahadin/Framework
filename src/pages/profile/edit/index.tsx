import Link from "next/link";

export default function EditProfilePage() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Halaman Edit Profile</h1>
            <p> halaman untuk edit profile.</p>

            <Link href="/profile">
                <button>Kembali ke Profile</button>
            </Link>
        </div>
    );
}
