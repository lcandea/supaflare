# Use Microsoft's devcontainer base image with Debian Trixie
FROM mcr.microsoft.com/devcontainers/base:trixie

# Switch to vscode user (already exists in base image with sudo)
USER vscode

# Install additional useful tools via apt (as vscode user with sudo)
RUN sudo apt-get update && sudo apt-get install -y --no-install-recommends \
    jq vim nano htop tree ripgrep fd-find bat unzip && \
    sudo apt-get autoremove -y && \
    sudo apt-get clean && \
    sudo rm -rf /var/lib/apt/lists/*

# Install Node.js (specific LTS version)
RUN curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash - && \
    sudo apt-get install -y nodejs && \
    sudo apt-get clean && \
    sudo rm -rf /var/lib/apt/lists/*

# Install pnpm
RUN sudo npm install -g pnpm

# Install Starship prompt
RUN curl -fsSL https://starship.rs/install.sh | sh -s -- --yes && \
    echo '' >> ~/.zshrc && \
    echo '# Starship prompt' >> ~/.zshrc && \
    echo 'eval "$(starship init zsh)"' >> ~/.zshrc

# Configure zsh history
RUN cat <<'EOF' >> ~/.zshrc

# Zsh history configuration
HISTFILE=~/.zsh_history
HISTSIZE=10000
SAVEHIST=10000
setopt appendhistory
setopt sharehistory
setopt inc_append_history
setopt hist_ignore_dups
setopt hist_ignore_space
EOF

# Install Deno
RUN curl -fsSL https://deno.land/install.sh | sh && \
    echo '' >> ~/.zshrc && \
    echo '# Deno' >> ~/.zshrc && \
    echo 'export DENO_INSTALL="$HOME/.deno"' >> ~/.zshrc && \
    echo 'export PATH="$DENO_INSTALL/bin:$PATH"' >> ~/.zshrc

# Install Claude Code
RUN curl -fsSL https://claude.ai/install.sh | bash && \
    echo '' >> ~/.zshrc && \
    echo '# Claude Code CLI' >> ~/.zshrc && \
    echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc

WORKDIR /workspace
SHELL ["/bin/zsh", "-c"]
