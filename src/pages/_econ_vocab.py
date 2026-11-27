"""이 페이지 개념의 JEL 분류 코드 대응(STW·Wikidata 대응은 아직 확인하지 않아 넣지 않음)."""
JEL_TITLE = {'O41': 'One, Two, and Multisector Growth Models', 'O47': 'Empirical Studies of Economic Growth; Aggregate Productivity; Cross-Country Output Convergence',
             'O33': 'Technological Change: Choices and Consequences; Diffusion Processes', 'O38': 'Technological Change: Government Policy',
             'J65': 'Unemployment Insurance; Severance Pay; Plant Closings', 'H53': 'National Government Expenditures and Welfare Programs',
             'C61': 'Optimization Techniques; Programming Models; Dynamic Analysis', 'E62': 'Fiscal Policy', 'D74': 'Conflict; Conflict Resolution; Alliances; Revolutions'}
def _v(*j): return {'jel': list(j), 'rel': 'closeMatch'}
VOCAB = {'solow-steady-state': _v('O41'), 'technology-absorption': _v('O33', 'O47'), 'pacing-problem': _v('O38', 'J65'), 'hamiltonian-policy-speed': _v('C61', 'O41'),
         'term/solow-model': _v('O41'), 'term/steady-state': _v('O41'), 'term/absorption-speed': _v('O33'), 'term/pacing-problem': _v('O38'), 'term/coverage-gap': _v('J65', 'H53'),
         'term/hamiltonian': _v('C61'), 'term/shadow-price': _v('C61'), 'term/automatic-stabilizer': _v('E62', 'J65'), 'term/unrest-threshold': _v('D74')}
