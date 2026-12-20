import type { Milestone } from "@/lib/data/types";
import { formatDate } from "@/lib/formatters";

export function MilestoneTable({ milestones }: { milestones: Milestone[] }) {
  if (milestones.length === 0) {
    return (
      <p className="border-t border-line py-6 text-ui text-ink-secondary">
        Belum ada milestones yang dicatat.
      </p>
    );
  }

  return (
    <table className="milestone-table">
      <thead>
        <tr>
          <th scope="col">Tanggal</th>
          <th scope="col">Catatan</th>
          <th scope="col">Kategori</th>
        </tr>
      </thead>
      <tbody>
        {milestones.map((milestone) => (
          <tr key={milestone.id}>
            <td data-label="Tanggal">
              <time className="numeric" dateTime={milestone.date}>
                {formatDate(milestone.date)}
              </time>
            </td>
            <td data-label="Catatan">{milestone.title}</td>
            <td data-label="Kategori">{milestone.category}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
