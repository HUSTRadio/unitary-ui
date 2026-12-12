# Git policy

In push mode, inspect the refs, changed paths and impact paths supplied by the runner. Use the local repository to check the corresponding changes. The runner does not include commit messages or a diff.

Never modify HEAD, refs, the Git index, repository configuration, or hook configuration. Stop with an explicit blocker when the repository scope or pushed ref range cannot be verified.
