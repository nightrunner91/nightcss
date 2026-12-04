const RULE_WIDTH = 3;

function pad(value, width) {
  return String(value).padEnd(width, ' ');
}

export function formatHuman(result, { version, quiet = false }) {
  const lines = [];
  lines.push(`nightcss-check ${version}`);
  lines.push(`CSS: ${result.files.css} files · HTML: ${result.files.html} files`);
  lines.push('');

  if (result.violations.length === 0) {
    lines.push('No problems found.');
    return `${lines.join('\n')}\n`;
  }

  if (!quiet) {
    let currentFile = null;

    for (const violation of result.violations) {
      if (violation.file !== currentFile) {
        if (currentFile !== null) lines.push('');
        currentFile = violation.file;
        lines.push(currentFile);
      }

      const location = `${violation.line}:${violation.column}`;
      lines.push(
        `  ${pad(location, 10)} ${pad(violation.severity, RULE_WIDTH)}  ${violation.message}  (${violation.rule})`,
      );
    }

    lines.push('');
  }

  lines.push(`${result.errors} errors, ${result.warnings} warnings`);

  if (result.warnings > 0 && result.errors === 0 && !result.strict) {
    lines.push('Warnings do not fail the build. Use --strict in CI to promote them.');
  }

  return `${lines.join('\n')}\n`;
}

export function formatJson(result, { version }) {
  return `${JSON.stringify(
    {
      version,
      strict: result.strict,
      summary: {
        errors: result.errors,
        warnings: result.warnings,
        files: result.files,
      },
      violations: result.violations,
    },
    null,
    2,
  )}\n`;
}
