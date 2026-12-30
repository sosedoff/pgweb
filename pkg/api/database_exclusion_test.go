package api

import "testing"

func TestDatabaseExcluded(t *testing.T) {
	for _, tc := range []struct {
		name, excluded string
		want           bool
	}{
		{"postgres", "template0, postgres ", true},
		{"Postgres", "postgres", false},
		{"app", "", false},
		{"app", "application", false},
	} {
		if got := databaseExcluded(tc.name, tc.excluded); got != tc.want {
			t.Errorf("databaseExcluded(%q, %q) = %v, want %v", tc.name, tc.excluded, got, tc.want)
		}
	}
}
