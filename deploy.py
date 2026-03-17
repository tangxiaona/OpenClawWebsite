import paramiko
import os

HOST = "42.193.179.13"
USER = "root"
PASS = "Admin@123"
REMOTE_DIR = "/var/www/openclaw-website"
LOCAL_DIST = os.path.join(os.path.dirname(__file__), "dist")
PORT = 10000

NGINX_CONF = f"""server {{
    listen {PORT};
    server_name _;
    root {REMOTE_DIR};
    index index.html;

    location / {{
        try_files $uri $uri/ /index.html;
    }}

    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff2?)$ {{
        expires 30d;
        add_header Cache-Control "public, immutable";
    }}

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
}}
"""

def upload_dir(sftp, local, remote):
    try:
        sftp.stat(remote)
    except FileNotFoundError:
        sftp.mkdir(remote)
    for item in os.listdir(local):
        local_path = os.path.join(local, item)
        remote_path = f"{remote}/{item}"
        if os.path.isdir(local_path):
            upload_dir(sftp, local_path, remote_path)
        else:
            print(f"  uploading {remote_path}")
            sftp.put(local_path, remote_path)

def run(ssh, cmd):
    print(f"$ {cmd}")
    _, stdout, stderr = ssh.exec_command(cmd, timeout=120)
    out = stdout.read().decode()
    err = stderr.read().decode()
    if out.strip():
        print(out.strip())
    if err.strip():
        print(err.strip())
    return out + err

def main():
    if not os.path.isdir(LOCAL_DIST):
        print("Error: dist/ not found. Run 'npm run build' first.")
        return

    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    print(f"Connecting to {HOST}...")
    ssh.connect(HOST, 22, USER, PASS, timeout=15)
    print("Connected!")

    # 1. Install Nginx if not present
    result = run(ssh, "nginx -v 2>&1 || echo NO_NGINX")
    if "NO_NGINX" in result:
        print("\n=== Installing Nginx ===")
        run(ssh, "apt-get update -qq && apt-get install -y nginx")

    # 2. Upload dist files
    print(f"\n=== Uploading to {REMOTE_DIR} ===")
    run(ssh, f"rm -rf {REMOTE_DIR} && mkdir -p {REMOTE_DIR}")
    sftp = ssh.open_sftp()
    upload_dir(sftp, LOCAL_DIST, REMOTE_DIR)
    sftp.close()

    # 3. Write Nginx config
    print("\n=== Configuring Nginx ===")
    sftp = ssh.open_sftp()
    with sftp.open("/etc/nginx/sites-available/openclaw-website", "w") as f:
        f.write(NGINX_CONF)
    sftp.close()
    run(ssh, "ln -sf /etc/nginx/sites-available/openclaw-website /etc/nginx/sites-enabled/openclaw-website")
    run(ssh, "nginx -t")

    # 4. Reload Nginx
    print("\n=== Reloading Nginx ===")
    run(ssh, "systemctl enable nginx && systemctl restart nginx")

    # 5. Verify
    print("\n=== Verifying ===")
    import time
    time.sleep(2)
    result = run(ssh, f"curl -s -o /dev/null -w '%{{http_code}}' http://localhost:{PORT}")
    if "200" in result:
        print(f"\nSuccess! Website is live at http://{HOST}:{PORT}")
    else:
        print(f"\nWarning: Got HTTP {result}, check Nginx logs")

    ssh.close()

if __name__ == "__main__":
    main()
