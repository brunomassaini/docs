// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  // ── Personal ──────────────────────────────────────────────────────────────
  personalSidebar: [
    { type: 'doc', id: 'personal/intro', label: 'Introduction' },
  ],

  // ── Work: one sidebar per project ─────────────────────────────────────────
  deliveryheroSidebar: [
    { type: 'doc', id: 'work/deliveryhero/intro',                 label: 'Introduction'        },
    { type: 'doc', id: 'work/deliveryhero/team',                  label: 'Team'                },
    { type: 'doc', id: 'work/deliveryhero/processes',             label: 'Processes'           },
    { type: 'doc', id: 'work/deliveryhero/technical-decisions',   label: 'Tech Decisions'      },
    { type: 'doc', id: 'work/deliveryhero/initiatives',           label: 'Initiatives'         },
    { type: 'doc', id: 'work/deliveryhero/runbooks',              label: 'Runbooks'            },
    { type: 'doc', id: 'work/deliveryhero/people',                label: 'People'              },
  ],

  lightstepSidebar: [
    { type: 'doc', id: 'work/lightstep/intro',          label: 'Introduction'    },
    { type: 'doc', id: 'work/lightstep/features',        label: 'Features'        },
    { type: 'doc', id: 'work/lightstep/architecture',    label: 'Architecture'    },
    { type: 'doc', id: 'work/lightstep/ui-components',   label: 'UI Components'   },
    { type: 'doc', id: 'work/lightstep/settings',        label: 'Settings'        },
    { type: 'doc', id: 'work/lightstep/data-management', label: 'Data Management' },
  ],

  garagioSidebar: [
    { type: 'doc', id: 'work/garagio/intro', label: 'Introduction' },
  ],

  veloraSidebar: [
    { type: 'doc', id: 'work/velora/intro', label: 'Introduction' },
  ],

  // ── JW ────────────────────────────────────────────────────────────────────
  jwSidebar: [
    { type: 'doc', id: 'jw/intro', label: 'Introduction' },
    { type: 'doc', id: 'jw/talks', label: 'Talks' },
    { type: 'doc', id: 'jw/public-talks/ja-e-mais-tarde-do-que-voce-imagina', label: 'N.° 181' },
  ],
};

export default sidebars;
